import {Link} from 'react-router-dom'

const BlogItem = props => {
  const {blogDetails} = props
  const {id, title, author, image_url} = blogDetails

  return (
    <li>
      <Link to={`/blogs/${id}`}>
        <img src={image_url} alt={title} />
        <h1>{title}</h1>
        <p>{author}</p>
      </Link>
    </li>
  )
}

export default BlogItem
