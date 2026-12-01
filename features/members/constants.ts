export type MemberType = {
  id: string;
  firstName: string;
  lastName: string;
  nickname: string;
  gender: "Male" | "Female";
  year: string; // "2015/2016"
  posts: string[];
  bio: string;
  occupation?: string;
  achievements?: string[];
  message?: string;
  featured?: boolean;
};


export const members: MemberType[] = [
  { id: "ngwa-emmanuel", firstName: "Emmanuel", lastName: "Ngwa", nickname: "Prof", gender: "Male", year: "2005/2006", posts: ["Head Boy"], bio: "Led the student body through the school's 2006 jubilee celebrations.", occupation: "Lecturer, University of Bamenda", achievements: ["PhD in Agronomy"], message: "PHS ANDEK taught me discipline and service.", featured: true },
  { id: "achu-brenda", firstName: "Brenda", lastName: "Achu", nickname: "Bee", gender: "Female", year: "2005/2006", posts: ["Head Girl"], bio: "Remembered for organising the first inter-house debate.", occupation: "Medical Doctor", featured: true },
  { id: "tita-collins", firstName: "Collins", lastName: "Tita", nickname: "Captain", gender: "Male", year: "2006/2007", posts: ["Sports Captain"], bio: "Captained the football team to the divisional finals.", occupation: "Civil Engineer" },
  { id: "fon-grace", firstName: "Grace", lastName: "Fon", nickname: "Gracie", gender: "Female", year: "2007/2008", posts: ["Deputy Head Girl"], bio: "Choir leader and chapel prefect.", occupation: "Teacher", featured: true },
  { id: "nkeng-peter", firstName: "Peter", lastName: "Nkeng", nickname: "PK", gender: "Male", year: "2007/2008", posts: [], bio: "Science club member who loved the school farm.", occupation: "Agribusiness Owner" },
  { id: "mbah-divine", firstName: "Divine", lastName: "Mbah", nickname: "Div", gender: "Female", year: "2008/2009", posts: ["Class Prefect"], bio: "Top performer in GCE Advanced Level.", occupation: "Accountant" },
  { id: "asong-clovis", firstName: "Clovis", lastName: "Asong", nickname: "Clo", gender: "Male", year: "2009/2010", posts: ["Senior Prefect"], bio: "Coordinated the dormitory clean-up campaigns.", occupation: "Software Developer", featured: true },
  { id: "ngum-mirabel", firstName: "Mirabel", lastName: "Ngum", nickname: "Mira", gender: "Female", year: "2009/2010", posts: [], bio: "Cultural dance troupe lead.", occupation: "Nurse" },
  { id: "tanyi-joel", firstName: "Joel", lastName: "Tanyi", nickname: "JT", gender: "Male", year: "2015/2016", posts: ["Head Boy"], bio: "Founded the school's first ICT club.", occupation: "Network Engineer", featured: true },
  { id: "eyong-sandra", firstName: "Sandra", lastName: "Eyong", nickname: "Sandy", gender: "Female", year: "2015/2016", posts: ["Head Girl"], bio: "Champion of girls' education initiatives.", occupation: "Lawyer", featured: true },
  { id: "neba-kelvin", firstName: "Kelvin", lastName: "Neba", nickname: "Kev", gender: "Male", year: "2015/2016", posts: [], bio: "Athletics team sprinter.", occupation: "Entrepreneur" },
  { id: "akum-faith", firstName: "Faith", lastName: "Akum", nickname: "Fifi", gender: "Female", year: "2018/2019", posts: ["Deputy Head Girl"], bio: "Library prefect and avid reader.", occupation: "University Student" },
];

