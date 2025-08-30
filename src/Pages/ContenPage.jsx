import ContentBody from '../Components/ContentBody';
import NavBar from '../Components/NavBar';
import NavigateBackButton from '../Components/NavigateBackButton';
import './ContentPage.css';

const ContentPage = ({title, body}) => {
    return (
        <>
            <NavBar />
            <ContentBody heading={title} body={body} />
            <NavigateBackButton />
        </>
    );
}

export default ContentPage;