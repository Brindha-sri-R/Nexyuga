import { ASSETS } from '../DATA/assets';
import SmartImage from './smart_image';
import './awards_showcase.css';

export default function AwardsShowcase() {
  return (
    <div className="journey-path-stage">
      <SmartImage
        src={ASSETS.journey.pathBg}
        alt="Nexyuga achievements hill and winding road"
        fallbackLabel="Our Journey Path"
        className="journey-path-stage__bg"
      />
    </div>
  );
}
