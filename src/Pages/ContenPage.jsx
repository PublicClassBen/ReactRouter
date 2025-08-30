import { useParams } from 'react-router-dom';
import ContentBody from '../Components/ContentBody';
import NavBar from '../Components/NavBar';
import NavigateBackButton from '../Components/NavigateBackButton';
import './ContentPage.css';

const ContentPage = ({data}) => {
    const { id } = useParams();
    const content = data.find(datum => datum.id === id);
    return (
        <>
            <NavBar />
            <ContentBody heading={content.title} body={content.content} />
            <NavigateBackButton />
        </>
    );
}

export default ContentPage;