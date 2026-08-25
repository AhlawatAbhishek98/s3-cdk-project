const cdk = require("aws-cdk-lib");
const { Stack } = cdk;
const s3 = require("aws-cdk-lib/aws-s3");

class S3CdkProjectStack extends Stack {
  constructor(scope, id, props) {
    super(scope, id, props);

    const bucket = new s3.Bucket(this, "MyS3Bucket", {
      // No bucket encryption is configured here.
      bucketName: "abhishek-ahlawat-bucket",
      removalPolicy: cdk.RemovalPolicy.DESTROY,
      autoDeleteObjects: true,
    });
    const bucket2 = new s3.Bucket(this, "MyS3Bucket2", {
      // No bucket encryption is configured here.
      bucketName: "abhishek-ahlawat-bucket2",
      removalPolicy: cdk.RemovalPolicy.DESTROY,
      autoDeleteObjects: true,
    });
  }
}

module.exports = { S3CdkProjectStack };
