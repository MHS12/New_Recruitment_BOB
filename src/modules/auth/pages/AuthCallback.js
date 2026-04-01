import { useEffect } from "react";
import { useMsal } from "@azure/msal-react";
import { useNavigate } from "react-router-dom";

const AuthCallback = () => {
  const { instance, accounts } = useMsal();
  const navigate = useNavigate();

  useEffect(() => {
    const account =
      instance.getActiveAccount() || accounts[0];

    if (!account) {
      console.log("No account found");
      navigate("/login", { replace: true });
      return;
    }

    // ✅ set active account (important)
    instance.setActiveAccount(account);

    console.log("Login success:", account);

    // ✅ redirect after login
    navigate("/dashboard", { replace: true });

  }, [accounts]);

  return <div>Logging in...</div>;
};

export default AuthCallback;