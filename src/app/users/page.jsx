import React from 'react';

const UsersPage = async () => {
    const res = await fetch('http://localhost:8000/users')
    const users = await res.json();
    console.log(users);

    return (
        <div>
            <h2>{users.length}</h2>
            <div className='grid grid-cols-3 gap-6'>
                 {
                users.map(user => <div key={user.id} 
                className="border-2 border-blue-500 p-4">
                    <h2>{user.name}</h2>
                    <h2>{user.email}</h2>
                    <h2>{user.age}</h2>
                    <h2>{user.role}</h2>
            </div>)
            }
            
           </div>
            
        </div>
    );
};

export default UsersPage;