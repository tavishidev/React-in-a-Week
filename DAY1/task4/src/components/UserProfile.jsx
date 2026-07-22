let user={name:"tavishi",age:20};

function UserProfile(){
    return(
        <>
        <h2>User Profile</h2>
        <p>{user && user.name}</p>
        </>
    );
}
export default UserProfile;