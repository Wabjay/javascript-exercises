import { Text, View, ScrollView } from "react-native";
import { SinglePost } from "./components/sections/singlePost.jsx";
 import { linkedInPosts } from "./components/postList.js";
export default function Index() {


//   const children = [
//     {
//       name: "Utsav M",
//       role: "CSS Tips to Make It Less Frustrating For You",
//       time: "3d",
//       profileImg: require("../assets/images/Posts/Utsav_DP.jpg"),
//       image: [require("../assets/images/Posts/Utsav.gif")],
//       reactionImg: ["like", "love", "insight"],
//       likes: 247,
//       comments: [
        
//         {
//           user: "Elena Rodriguez",
//           userImg: require("../assets/images/Posts/Theodore.jpg"),
//           comment: `A Cleaner Way to Handle Dark Mode in CSS 🌗

// (Without JS)

// So, here's the thing:

// Instead of writing massive media queries and repeating your variables twice...

// Modern CSS lets you handle dark mode directly inside your variables!

// 🔥 The Modern Way:

// :root {
//  color-scheme: light dark;
//  --bg-color: light-dark(white, black);
//  --text-color: light-dark(black, white);
// }

// Let’s break it down:

// ✅ color-scheme: light dark;

// This is the "master switch." It tells the browser your site officially supports both modes. 

// Important: The light-dark() function will NOT work unless you include this line! It also automatically styles scrollbars and form inputs to match the theme.

// ✅ light-dark() function

// This is the real star!

// It takes two arguments: light-dark(value-for-light, value-for-dark).

// --text-color: light-dark(black, white);

// No more @media (prefers-color-scheme) blocks cluttering up your file. Just one clean line, and the browser instantly picks the right color based on the user's system settings.

// Browser Support: It's supported in all the major browsers, with a global support of 88%

// Let me know what do you think about it.

//                   PS: If you want to learn 100+ modern CSS features, get a FREE full list`,
//         },
//         {
//           user: "Theodore",
//           userImg: require("../assets/images/Posts/Theodore.jpg"),
//           comment:
//             "Absolutely agree! The future of product development is human-centered design.",
//         },
//       ],
//       repost: 34,
//       title: "The Power of User Feedback in Product Development",
//       content:
//         "After launching our latest feature, we received over 500 user responses in just 48 hours. The insights were invaluable. Remember: your users are your best product advisors. Listen to them, iterate quickly, and never stop improving. What's your approach to gathering user feedback?",
//     },

//     {
//       name: "Jimoh Abdulwahab",
//       role: "HR & People Operations Leader",
//       time: "10h.",
//       profileImg: require("../assets/images/Resume.png"),
//       image: [
//         require("../assets/images/Resume.png"),
//         require("../assets/images/Step_1.png"),
//       ],
//       reactionImg: [{ type: "like" }, { type: "love" }, { type: "insight" }],
//       likes: 92,
//       comments: [
//         {
//           user: "Adams Ismail",
//           userImg: require("../assets/images/Resume.png"),
//           comment: "This is the comment",
//         },
//       ],
//       repost: 10,
//       title: "Sample Post",
//       content:
//         "This is a sample post content. It has more details than the previous one. It elaborates on various aspects of the topic being discussed. It provides insights and information that are valuable to the reader.",
//     },

//     {
//       name: "Jimoh Sheriffdeen",
//       role: "HR & People Operations Leader",
//       time: "10h.",
//       profileImg: require("../assets/images/Resume.png"),
//       image: [require("../assets/images/Resume.png")],
//       title: "Sample Post",
//       content:
//         "This is a sample post content. It has more details than the previous one. It elaborates on various aspects of the topic being discussed. It provides insights and information that are valuable to the reader.",
//     },

//     {
//       name: "Jimoh Abdulwahab",
//       role: "HR & People Operations Leader",
//       time: "10h.",
//       profileImg: require("../assets/images/Resume.png"),
//       image: [
//         require("../assets/images/Resume.png"),
//         require("../assets/images/Step_1.png"),
//       ],
//       title: "Sample Post",
//       content: "This is a sample post content.",
//     },
//   ];


  return (
    
    <ScrollView style={{fontFamily: 'Arial', backgroundColor: '#f0f0f0'}}> 
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          gap: 24,
          paddingVertical: 4,
        }}
      >
        {linkedInPosts.length > 0 &&
          linkedInPosts.map((post, index) => (
            <SinglePost key={index} content={post} />
          ))}
      </View>
    </ScrollView>
  );
}
