import ContentBody from '../Components/ContentBody';
import NavBar from '../Components/NavBar';
import NavigateBackButton from '../Components/NavigateBackButton';
import './HomePage.css';

const HomePage = ({title, body}) => {
    return (
        <>
            <NavBar />
            <ContentBody heading={title} body={body}/>
            <NavigateBackButton />
        </>
    )
};

export default HomePage;