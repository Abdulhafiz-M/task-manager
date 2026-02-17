import ClockLoader from 'react-spinners/ClockLoader';

const override = {
    display: 'block',
    margin: '100px auto'
}
const spinner = ({loading}) => {
  return (
    <ClockLoader 
    color='#4338ca'
    loading={loading}
    cssOverride= {override}
    size={100}
    />
  )
}
export default spinner