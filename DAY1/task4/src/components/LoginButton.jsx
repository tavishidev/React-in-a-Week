
let isLoggedIn=true;
let message
isLoggedIn
?message="logout"
:message="login";

function LoginButton(){
    return(
        <>
        {/* user logged in using ternary operator*/}
        <h2>Login Button</h2>
        <button>{message}</button>
        </>
    );
}
export default LoginButton;