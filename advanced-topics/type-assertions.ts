// Create the API response variables
const apiResponse: unknown = '{"userId": 42, "username": "alice_dev", "isActive": true}';
const secondApiResponse: unknown = '{"userId": 15, "username": "bob_admin", "isActive": false}';
const thirdApiResponse: unknown = '{"userId": 99, "username": "charlie_user", "isActive": true}';

// Create the processUserData function here
function processUserData(data: unknown) {
    let user = data as string;
    let parsedResult = JSON.parse(user);
    let result = parsedResult as { userId: number, username: string, isActive: boolean };
    return `User ${result.userId}: ${result.username} (Active: ${result.isActive}) `;
}

// Test the function and print results
console.log(processUserData(apiResponse));
console.log(processUserData(secondApiResponse));
console.log(processUserData(thirdApiResponse));