import React from 'react';

const Comment = ({comment, users}) => {
    const author = users.find(item => item.id === comment.userId);
    return (
        <div className="comment">
            <strong>{author ? `${author.name} (${author.login})` : 'Unknown user'}</strong>
            <p>{comment.text}</p>
        </div>
    );
};

export default Comment;
