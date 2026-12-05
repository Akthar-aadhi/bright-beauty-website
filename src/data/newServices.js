import imgDetan from '../assets/images/service-detan.jpg';
import imgFacial from '../assets/images/service-facial.jpg';
import imgWrinkleRemoval from '../assets/images/service-wrinkle-removal.jpg';
import imgAcneFacial from '../assets/images/service-acne-facial.jpg';
import imgHairStraightening from '../assets/images/service-hair-straightening.jpg';
import imgHairSmoothing from '../assets/images/service-hair-smoothing.jpg';
import imgHeadSteam from '../assets/images/service-head-steam.jpg';
import imgDandruffRemoval from '../assets/images/service-dandruff-removal.jpg';
import imgBridalMakeup from '../assets/images/service-bridal-makeup.jpg';
import imgNoseEarPiercing from '../assets/images/service-nose-ear-piercing.jpg';

export const NEW_SERVICE_GROUPS = [
  {
    category: 'Beauty & Skincare',
    items: [
      { name: 'Detan', image: imgDetan },
      { name: 'Facial', image: imgFacial },
      { name: 'Wrinkle Removal', image: imgWrinkleRemoval },
      { name: 'Acne Facial', image: imgAcneFacial },
    ],
  },
  {
    category: 'Hair Treatments',
    items: [
      { name: 'Hair Straightening', image: imgHairStraightening },
      { name: 'Hair Smoothing', image: imgHairSmoothing },
      { name: 'Head Steam', image: imgHeadSteam },
      { name: 'Dandruff Removal', image: imgDandruffRemoval },
    ],
  },
  {
    category: 'Other Services',
    items: [
      { name: 'Bridal Makeup', image: imgBridalMakeup },
      { name: 'Nose and Ear Piercing', image: imgNoseEarPiercing, note: 'Using a Piercing Gun' },
    ],
  },
];
