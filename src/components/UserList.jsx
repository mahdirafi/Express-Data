import React, { use } from 'react';

const UserList = ({userPromise}) => {
    const user =use(userPromise);
    return (
        <div>
        <h2>All User Number: {user.length}</h2>

        </div>
    );
};

export default UserList;