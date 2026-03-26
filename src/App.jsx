import Card from './components/card'

const jobsOpenings = [
  {
    nameofcompany: 'Google',
    dateposted: '5 days ago',
    post: 'Frontend Developer',
    tag1: 'Full Time',
    tag2: 'Junior Level',
    pay: '$45/hr',
    location: 'Mumbai, India',
  },
  {
    nameofcompany: 'Amazon',
    dateposted: '2 weeks ago',
    post: 'Backend Engineer',
    tag1: 'Full Time',
    tag2: 'Mid Level',
    pay: '$50/hr',
    location: 'Bangalore, India',
  },
  {
    nameofcompany: 'Microsoft',
    dateposted: '10 days ago',
    post: 'Software Engineer',
    tag1: 'Full Time',
    tag2: 'Junior Level',
    pay: '$48/hr',
    location: 'Hyderabad, India',
  },
  {
    nameofcompany: 'Netflix',
    dateposted: '3 weeks ago',
    post: 'UI/UX Designer',
    tag1: 'Part Time',
    tag2: 'Senior Level',
    pay: '$60/hr',
    location: 'Remote',
  },
  {
    nameofcompany: 'Meta',
    dateposted: '1 week ago',
    post: 'React Developer',
    tag1: 'Full Time',
    tag2: 'Mid Level',
    pay: '$55/hr',
    location: 'Gurgaon, India',
  },
  {
    nameofcompany: 'Tesla',
    dateposted: '4 days ago',
    post: 'Embedded Systems Engineer',
    tag1: 'Full Time',
    tag2: 'Senior Level',
    pay: '$65/hr',
    location: 'Pune, India',
  },
  {
    nameofcompany: 'Spotify',
    dateposted: '6 days ago',
    post: 'Data Analyst',
    tag1: 'Part Time',
    tag2: 'Junior Level',
    pay: '$40/hr',
    location: 'Remote',
  },
  {
    nameofcompany: 'Adobe',
    dateposted: '8 days ago',
    post: 'Product Manager',
    tag1: 'Full Time',
    tag2: 'Senior Level',
    pay: '$70/hr',
    location: 'Noida, India',
  },
  {
    nameofcompany: 'Uber',
    dateposted: '2 days ago',
    post: 'Android Developer',
    tag1: 'Full Time',
    tag2: 'Mid Level',
    pay: '$52/hr',
    location: 'Delhi, India',
  },
  {
    nameofcompany: 'Airbnb',
    dateposted: '12 days ago',
    post: 'Full Stack Developer',
    tag1: 'Full Time',
    tag2: 'Senior Level',
    pay: '$62/hr',
    location: 'Remote',
  },
]

const App = () => {
  return (
    <div className="parent">
      {jobsOpenings.map((job) => (
        <Card
          key={`${job.nameofcompany}-${job.post}`}
          nameofcompany={job.nameofcompany}
          dateposted={job.dateposted}
          post={job.post}
          tag1={job.tag1}
          tag2={job.tag2}
          pay={job.pay}
          location={job.location}
        />
      ))}
    </div>
  )
}

export default App
