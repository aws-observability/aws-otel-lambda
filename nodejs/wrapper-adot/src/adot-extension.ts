import { W3CTraceContextPropagator } from '@opentelemetry/core';
import type { TextMapPropagator } from '@opentelemetry/api';
import { B3InjectEncoding, B3Propagator } from '@opentelemetry/propagator-b3';
import { AWSXRayPropagator } from '@opentelemetry/propagator-aws-xray';

// Subset of the upstream layer's SdkConfig that this extension changes.
// The upstream layer calls configureSdk() with its Lambda defaults before it
// starts the SDK with startNodeSdk().
interface AdotSdkConfig {
  propagators?: TextMapPropagator[];
  [key: string]: unknown;
}

declare global {
  function configureSdk(defaultConfig: AdotSdkConfig): AdotSdkConfig;
}

// startNodeSdk() has no idGenerator option, so the layer uses the SDK's
// random W3C trace IDs. X-Ray accepts W3C trace IDs, so the X-Ray ID
// generator is no longer needed.
if (!process.env.OTEL_PROPAGATORS) {
  global.configureSdk = (config: AdotSdkConfig) => {
    return {
      ...config,
      propagators: [
        new AWSXRayPropagator(),
        new W3CTraceContextPropagator(),
        new B3Propagator(),
        new B3Propagator({ injectEncoding: B3InjectEncoding.MULTI_HEADER }),
      ],
    };
  };
}
