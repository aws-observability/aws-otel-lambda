# AWS managed OpenTelemetry Lambda Layers

<p>
  <img alt="ADOT Collector" src="https://img.shields.io/badge/ADOT%20Collector-v0.166.0-blue?logo=opentelemetry&logoColor=white">
  <img alt="Architectures" src="https://img.shields.io/badge/arch-amd64%20%7C%20arm64-informational?logo=awslambda&logoColor=white">
  <img alt="Runtimes" src="https://img.shields.io/badge/runtimes-.NET%20%7C%20Go-success">
</p>

> [!IMPORTANT]
> 📢 **Recommended:** use the [ADOT Lambda layers with Application Signals](https://aws-otel.github.io/docs/getting-started/lambda). They instrument your function without a separate collector and send telemetry straight to Amazon CloudWatch.

## 🗄️ (Not Recommended) Legacy ADOT Lambda Layers with Embedded Collector

> [!WARNING]
> These layers add the overhead of a collector running inside your function. Use them only if you need to export telemetry to an endpoint other than CloudWatch. See [Using the legacy ADOT Lambda Layers with embedded collector](https://aws-otel.github.io/docs/getting-started/lambda#not-recommended-using-the-legacy-adot-lambda-layers-with-embedded-collector).

### 📦 Collector layer `v0.166.0`

The collector layer is the one to use with [.NET](https://aws-otel.github.io/docs/getting-started/lambda/lambda-dotnet) and [Go](https://aws-otel.github.io/docs/getting-started/lambda/lambda-go), since Go has no Application Signals layer.

| Architecture | Layer name | Contents |
|--------------|------------|----------|
| 🖥️ `amd64` (x86_64) | **`aws-otel-collector-amd64-ver-1-166-0`** | ADOT Collector for Lambda `v0.166.0` |
| 💪 `arm64` (Graviton) | **`aws-otel-collector-arm64-ver-1-166-0`** | ADOT Collector for Lambda `v0.166.0` |

<details>
<summary><b>📜 Older SDK layers with embedded collector (no longer documented on the ADOT site)</b></summary>
<br>

As a downstream Repo of [opentelemetry-lambda](https://github.com/open-telemetry/opentelemetry-lambda), ___aws-otel-lambda___ publishes AWS managed OpenTelemetry Lambda layers that are preconfigured for use with AWS services and bundle the reduced ADOT Collector. Users can onboard to OpenTelemetry in their existing Lambda functions by adding these ready-made layers directly.

| Layer | Contents | ADOT Collector |
|-------|----------|----------------|
| 🐍 [**`aws-otel-python-<amd64\|arm64>-ver-1-32-0`**](https://aws-otel.github.io/docs/getting-started/lambda/lambda-python) | OpenTelemetry Python `v1.32.0` | `v0.49.0` |
| 🟩 [**`aws-otel-nodejs-<amd64\|arm64>-ver-1-30-2`**](https://aws-otel.github.io/docs/getting-started/lambda/lambda-js) | OpenTelemetry JavaScript Core `v1.30.0` with AWS Lambda Instrumentation `v0.50.3` | `v0.49.0` |
| ☕ [**`aws-otel-java-wrapper-<amd64\|arm64>-ver-1-32-0`**](https://aws-otel.github.io/docs/getting-started/lambda/lambda-java) | OpenTelemetry Java `v1.32.0` | `v0.49.0` |
| ☕ [**`aws-otel-java-agent-<amd64\|arm64>-ver-1-32-0`**](https://aws-otel.github.io/docs/getting-started/lambda/lambda-java-auto-instr) | AWS Distro for OpenTelemetry Java Instrumentation `v1.32.0` | `v0.49.0` |

</details>


## Sample Apps
We provide [SAM and Terraform sample applications](sample-apps/) for AWS managed OpenTelemetry Lambda layers. You can play with these samples by the following:
1. Install AWS Cli, AWS SAM, Terraform, and configure AWS credentials correctly.
2. Checkout the current Repo by
   
   ```
   git clone --recurse-submodules https://github.com/aws-observability/aws-otel-lambda.git
   ```
   
3. Go to the language folder, such as `python`, `java`, run

   ```
   ./build.sh
   ```
4. Go to a sample application folder, such as `sample-apps/aws-sdk/deploy/wrapper/`.
    
5. Deploy sample application by,
       
    For Terraform sample application
    ```
    terraform init
    terraform apply -auto-approve
    ```
 To Deploy SAM sample application, navigate to `sample-apps/python-aws-sdk-aiohttp-sam/` and run.
    ```
    ./run.sh
    ```
## ADOT Lambda Layer available components

This table represents the components that the ADOT Lambda Layer will support and can be used in the [custom configuration for ADOT collector on Lambda](https://aws-otel.github.io/docs/getting-started/lambda#custom-configuration-for-the-adot-collector-on-lambda). The highlighted components below are developed by AWS in-house.

| Receiver       | Exporter                      | Extensions                  |
|----------------|-------------------------------|-----------------------------|
|otlpreceiver    | `awsemfexporter`              |`sigv4authextension`         |
|                | `awsxrayexporter`             |                             |
|                | prometheusremotewriteexporter |                             |
|                | debugexporter                 |                             |
|                | otlpexporter                  |                             |
|                | otlphttpexporter              |                             |

## Security

See [CONTRIBUTING](CONTRIBUTING.md#security-issue-notifications) for more information.

## Support 

Please note that as per policy, we're providing support via GitHub on a best effort basis. However, if you have AWS Enterprise Support you can create a ticket and we will provide direct support within the respective SLAs.

## License

This project is licensed under the Apache-2.0 License.
