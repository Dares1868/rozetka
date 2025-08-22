import LoginForm from "../components/LoginForm";

function LoginPage() {
  return (
    <div style={{ 
      height: "100vh", 
      width: "100vw",
      background: "rgba(68, 178, 111, 1)", 
      display: "flex", 
      justifyContent: "center", 
      alignItems: "center",
      margin: 0,
      padding: 0,
      position: "fixed",
      top: 0,
      left: 0
    }}>
      <LoginForm />
    </div>
  );
}

export default LoginPage;