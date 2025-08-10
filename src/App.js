import axios from "axios";
import './App.css';
import React, { useState } from 'react';

function App() {
  const [data, setData] = useState([])
  const getNews = () => {
    axios.get("https://newsapi.org/v2/top-headlines?country=us&apiKey=cdce2643adec4f8da71ab24b0377cf63")
      .then((response) => {
        setData(response.data.articles)
      })
  }
  return (
    <>
      <div className='container my-3'>
        <button className='btn btn-primary' onClick={getNews}>Get News</button>
      </div>
      <div className="container">
        <div className="row">
          {
            data.map((value) => {
              return (
                <div className="col-md-4">
                  <div className="card" style={{ width: '18' }}>
                    <img src={value.urlToImage} className="card-img-top" alt="..." />
                    <div className="card-body">
                      <h5 className="card-title">{value.title}</h5>
                      <p className="card-text">{value.description}</p>
                      <a href={value.url} className="btn btn-primary">Go News</a>
                    </div>
                  </div>
                </div>
              )
            })
          }
        </div>
      </div>
    </>
  );
}

export default App;
