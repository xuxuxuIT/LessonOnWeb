function NewsList({ news }) {
  return (
    <div className="news-list">
      {news.map((item) => (
        <div className="news-item" key={item.id}>
          <h2>
            {item.id}. {item.title}
          </h2>

          <p>{item.body}</p>

          <span>Author ID: {item.userId}</span>
        </div>
      ))}
    </div>
  );
}

export default NewsList;
