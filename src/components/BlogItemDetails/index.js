import {Component} from 'react'

class BlogItemDetails extends Component {
  state = {blogData: {}, isLoading: true}

  componentDidMount() {
    this.getBlogDetails()
  }

  getBlogDetails = async () => {
    const {match} = this.props
    const {id} = match.params

    const response = await fetch(`https://apis.ccbp.in/blogs/${id}`)
    const data = await response.json()

    this.setState({blogData: data, isLoading: false})
  }

  render() {
    const {blogData, isLoading} = this.state

    if (isLoading) {
      return <div data-testid="loader">Loading...</div>
    }

    const {title, image_url, content, avatar_url, author} = blogData

    return (
      <div>
        <h1>{title}</h1>
        <img src={image_url} alt={title} />
        <div>
          <img src={avatar_url} alt={author} />
          <p>{author}</p>
        </div>
        <p>{content}</p>
      </div>
    )
  }
}

export default BlogItemDetails
