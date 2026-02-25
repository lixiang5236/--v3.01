import React from 'react';
import './CommentTable.css';

const CommentTable = () => {
  // 使用与第一页相同的数据结构
  const comments = [
    {
      user: '用户1',
      content: '评论内容',
      sentiment: '正面',
      time: '2025-03-04 18:06'
    }
    // ... 更多评论数据
  ];

  return (
    <div className="comment-container">
      <table className="comment-table">
        <thead>
          <tr>
            <th>用户</th>
            <th>评论内容</th>
            <th>情感倾向</th>
            <th>时间</th>
          </tr>
        </thead>
        <tbody>
          {comments.map((comment, index) => (
            <tr key={index}>
              <td>{comment.user}</td>
              <td>{comment.content}</td>
              <td>{comment.sentiment}</td>
              <td>{comment.time}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CommentTable;