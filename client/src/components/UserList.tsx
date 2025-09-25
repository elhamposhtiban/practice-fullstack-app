import React from "react";
import UserCard from "./UserCard";
import { User } from "../types";

interface UserListProps {
  users: User[];
  onEditUser: (user: User) => void;
  onDeleteUser: (userId: number) => void;
}

const UserList: React.FC<UserListProps> = ({
  users,
  onEditUser,
  onDeleteUser,
}) => {
  if (users.length === 0) {
    return (
      <div className="loading">
        <h3>No users found</h3>
        <p>Add some users to get started!</p>
      </div>
    );
  }

  return (
    <div>
      <h2>Users ({users.length})</h2>
      <div className="users-grid">
        {users.map((user) => (
          <UserCard
            key={user.id}
            user={user}
            onEdit={() => onEditUser(user)}
            onDelete={() => onDeleteUser(user.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default UserList;
