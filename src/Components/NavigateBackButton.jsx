import './NavigateBackButton.css';
import { useNavigate } from 'react-router-dom';

const NavigateBackButton = () => {
    const navigate = useNavigate();
    return (
        <button className='NavigateBackButton' onClick={() => navigate(-1)}>Go Back</button>
    )
}

export default NavigateBackButton;