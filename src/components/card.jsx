import { Bookmark } from 'lucide-react'
import BrandLogo from './brand-logo'

const Card = ({
  nameofcompany,
  dateposted,
  post,
  tag1,
  tag2,
  pay,
  location,
}) => {
  return (
    <div className="card">
      <div className="top">
        <BrandLogo company={nameofcompany} />
        <button>
          Save <Bookmark size={12} />
        </button>
      </div>
      <div className="center">
        <h3>
          {nameofcompany} <span>{dateposted}</span>
        </h3>
        <h2>{post}</h2>
        <div className="tag">
          <h4>{tag1}</h4>
          <h4>{tag2}</h4>
        </div>
      </div>

      <div className="bottom">
        <div>
          <h3>{pay}</h3>
          <p>{location}</p>
        </div>
        <button>Apply Now</button>
      </div>
    </div>
  )
}

export default Card

