import * as cdk from 'aws-cdk-lib/core';
import * as amplify from '@aws-cdk/aws-amplify-alpha';
import * as codebuild from 'aws-cdk-lib/aws-codebuild';
import { Construct } from 'constructs';
// import * as sqs from 'aws-cdk-lib/aws-sqs';

export class PortfolioInfrastrutureStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    //Amplify Application
    const amplifyApp = new amplify.App(this, 'PortfolioApplication', {
      appName: 'Portfolio',
      //Connect to my github repo
      sourceCodeProvider: new amplify.GitHubSourceCodeProvider({
        owner: 'jjmedranop',
        repository: 'portfolio',
        oauthToken: cdk.SecretValue.secretsManager('github-token')
      }),

      platform: amplify.Platform.WEB_COMPUTE,

      environmentVariables: {
        AMPLIFY_MONOREPO_APP_ROOT: 'portfolio',
      },

      //Build Specification
      buildSpec: codebuild.BuildSpec.fromObjectToYaml({
        version: '1.0',
        applications: [
          {
            appRoot: 'portfolio',
            frontend: {
              phases: {
                preBuild: {
                  commands: [
                    'echo "starting this build"',
                    'npm install',
                  ],
                },
                build: {
                  commands: [
                    'echo "building our nextjs app..."',
                    'npm run build',
                    'echo "build is completed"'
                  ],
                },
              },
              artifacts: {
                baseDirectory: '.next',
                files: ['**/*'],
              },
              cache: {
                paths: [
                  'node_modules/**/*',
                  '.next/cache/**/*',
                ],
              },
            },
          },
        ], 
      }), 
    });

    const mainBranch = amplifyApp.addBranch('main', {
      autoBuild: true,
    })
  }
}
