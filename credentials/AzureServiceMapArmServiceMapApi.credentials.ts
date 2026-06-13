import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AzureServiceMapArmServiceMapApi implements ICredentialType {
        name = 'N8nDevAzureServiceMapArmServiceMapApi';

        displayName = 'Azure Service Map Arm Service Map API';

        icon: Icon = { light: 'file:../nodes/AzureServiceMapArmServiceMap/azure-service-map-arm-service-map.png', dark: 'file:../nodes/AzureServiceMapArmServiceMap/azure-service-map-arm-service-map.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Azure Service Map Arm Service Map API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
