import {Component} from 'react'
import BlogItem from '../BlogItem'
import './index.css'

const blogsApiUrl = 'https://apis.ccbp.in/blogs'

class Home extends Component {
  state = {blogsList: [], isLoading: true}

  componentDidMount() {
    this.getBlogs()
  }

  getBlogs = async () => {
    const response = await fetch(blogsApiUrl)
    const data = await response.json()
    this.setState({blogsList: data, isLoading: false})
  }

  render() {
    const {blogsList, isLoading} = this.state

    if (isLoading) {
      return <div data-testid="loader">Loading...</div>
    }

    return (
      <div className="home-container">
        <div className="profile-container">
          <img
            src="https://assets.ccbp.in/frontend/react-js/profile-img.png"
            alt="profile"
            className="profile-img"
          />
          <h1>Wade Warren</h1>
          <p>Software developer at UK</p>
        </div>

        <ul className="blogs-list">
          {blogsList.map(blog => (
            <BlogItem key={blog.id} blogDetails={blog} />
          ))}
        </ul>
      </div>
    )
  }
}

export default Home
