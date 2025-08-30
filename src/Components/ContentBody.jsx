import './ContentBody.css';

const ContentBody = ({heading, body}) => {
    return (
        <div className='ContentBody'>
            <h3>{heading}</h3>
            <p>{body}</p>
        </div>
    )
}

export default ContentBody;