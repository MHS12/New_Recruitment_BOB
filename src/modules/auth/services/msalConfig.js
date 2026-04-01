export const msalConfig = {
  auth: {
    clientId: "cd56da03-d902-480a-9036-2d86da88d54c", // Replace with your Azure AD app's client ID
    authority: "https://login.microsoftonline.com/f74c48c6-7f19-4f6e-95e9-83c6e1dfdbd0", // Replace with your Azure AD tenant ID
    redirectUri: "http://localhost:3000/auth/callback", // Replace with your app's redirect URI
  },
};
 
// export const loginRequest = {
//   // scopes: ["openid", "profile", "email"]
//   scopes: ["api://cd56da03-d902-480a-9036-2d86da88d54c/access_as_user"]
// };

export const loginRequest = {
  scopes: ["openid", "profile", "email"],
};

export const apiRequest = {
  scopes: ["api://cd56da03-d902-480a-9036-2d86da88d54c/access_as_user"],
};