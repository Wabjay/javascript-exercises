import { Image, Pressable, StyleSheet, View, Text } from "react-native";

export function AddReaction({ content, title }) {
  const Reactions = [
    {
      text: "Like",
      icon: require("./../../../assets/images/like.png"),
    },
    {
      text: "Comment",
      icon: require("./../../../assets/images/comment.png"),
    },
    {
      text: "Repost",
      icon: require("./../../../assets/images/repost.png"),
    },
    {
      text: "Send",
      icon: require("./../../../assets/images/send.png"),
    },
  ];

  return (
    <View style={styles.content}>
      <View
        style={{
          flexDirection: "row", 
  width: "100%", 
  justifyContent: "space-around" 
        }}
      >
        {Reactions.map((reaction, index) => (
  <Pressable style={{}} onPress={() => {}} key={index}>
    <View
      style={{
        display: "flex",
        gap: 4,
        flexDirection: "column",
        justifyContent: "space-around",
        alignItems: "center",
        width: "100%"
      }}
    >
      <Image
        source={reaction.icon}
        style={{ width: 24, height: 24 }}
      />
      <Text>{reaction.text}</Text>
    </View>
  </Pressable>
))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 16,
    justifyContent: "space-between",
    marginBottom: 8,
    backgroundColor: "white",
    width: "100%",
  },
  bio: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    width: "65%",
    fontSize: 18,
  },
  image: {
    borderRadius: "100%",
    width: 20,
    height: 20,
  },
});
