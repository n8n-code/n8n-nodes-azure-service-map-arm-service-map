import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class AzureServiceMapArmServiceMap implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure Service Map Arm Service Map',
                name: 'N8nDevAzureServiceMapArmServiceMap',
                icon: { light: 'file:./azure-service-map-arm-service-map.png', dark: 'file:./azure-service-map-arm-service-map.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Service Map API Reference',
                defaults: { name: 'Azure Service Map Arm Service Map' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzureServiceMapArmServiceMapApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
