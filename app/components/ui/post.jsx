import { useState } from "react";
import {
  Image,
  StyleSheet,
  View,
  Text,
  ScrollView,
  Dimensions,
  TouchableOpacity,
} from "react-native";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

export function Post({ content, title }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showMoreButton, setShowMoreButton] = useState(false);

  return (
    <View style={styles.content}>
      <View style={styles.bio}>
        <Text numberOfLines={isExpanded ? undefined : 2} ellipsizeMode="tail">
          {content.content}
        </Text>

          <TouchableOpacity onPress={() => setIsExpanded(!isExpanded)}>
            <Text style={{ color: "blue" }}>
              {isExpanded ? "Show Less" : "more"}
            </Text>
          </TouchableOpacity>
        
      </View>
      {content.image.length > 1 && (
        <Text style={{ fontSize: 14, fontWeight: '600', width: '100%', textAlign: 'left', paddingLeft: 16 }}>Pages {content.image.length}</Text>
      )}
      {content.image.length === 1 ? (
        <Image
          source={content.image[0]}
          style={{ width: SCREEN_WIDTH * 1, height: 500}}
          resizeMode="cover"
        />
      ) : (
   
        <ScrollView
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          style={{ width: SCREEN_WIDTH * 1, backgroundColor: '#f0f0f0', paddingBottom: 12, }}
          contentContainerStyle={{ gap: 12 }}
        >
          {content.image.map((img, index) => (
            <Image
              key={index}
              source={img}
              style={{
                width: SCREEN_WIDTH * 0.9,
                height: 500,
                borderRadius: 12,
              }}
            />
          ))}
        </ScrollView>
      
      )}
      
    </View>
  );
}

const styles = StyleSheet.create({
  heading: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  content: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",

    gap: 8,
    width: "100%",
  },
  bio: {
    display: "flex",
    flexDirection: "row",
    alignItems: "flex-end",
    width: "100%",
    padding: 16,
    fontSize: 18,
    
    backgroundColor: 'white'
  },
  postImage: {
    borderRadius: "20px",
    width: "100%",
    height: "400px",
    resizeMode: "cover",
  },
  followButton: {
    color: "#1DA1F2",
    fontWeight: "700",
    width: "fit-content",
  },
});
