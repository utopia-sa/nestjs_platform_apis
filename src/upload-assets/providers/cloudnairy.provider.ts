// import { v2 as cloudinary } from 'cloudinary';

// export const CloudinaryProvider = {
//   provide: 'CLOUDINARY',
//   useFactory: () => {
//     cloudinary.config({
//       cloud_name: 'dqb3ka5lb',
//       api_key: '831819613581579',
//       api_secret: '-fynNWE7V5Hh-HLO3sZJ3I4OtTs',
//     });
//     return cloudinary; // NOT cloudinary.config()
//   },
// };

import { v2 } from 'cloudinary';

export const CloudinaryProvider = {
  provide: 'CLOUDINARY',
  useFactory: (): typeof v2 => {
    v2.config({
      cloud_name: 'dqb3ka5lb',
      api_key: '831819613581579',
      api_secret: '-fynNWE7V5Hh-HLO3sZJ3I4OtTs',
    });
    return v2;
  },
};
