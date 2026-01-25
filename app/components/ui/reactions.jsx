import { Image, Pressable, StyleSheet, Text, View } from "react-native";

const Dot = () => <Text style={{ fontSize: 14, color: "#666" }}>•</Text>;

export function Reactions({ content, title }) {
  const reactionsIcon = {
    like: require("../../../assets/images/like.svg"),
    love: require("../../../assets/images/love.svg"),
    insight: require("../../../assets/images/insight.svg"),
    funny: require("../../../assets/images/funny.svg"),
    celebrate: require("../../../assets/images/celebrate.svg"),
    support: require("../../../assets/images/support.svg"),
  };
  return (
    <View style={styles.content}>
      <View
        style={{
          width: "23%",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <View
          style={{
            width: "10%",
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            gap: -12,
          }}
        >
          {content.reactionImg &&
            Array.from(
              new Set(
                content.reactionImg.map((img) =>
                  typeof img === "string" ? img : img.type,
                ),
              ),
            ).map((type) => (
              <Image
                key={type}
                source={reactionsIcon[type]}
                style={styles.image}
              />
            ))}
        </View>
        <Text style={{ fontSize: 14, fontWeight: "600" }}>
          {content.likes && content.likes}
        </Text>
      </View>

      <View
        style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "baseline",
          gap: 12,
        }}
      >
        <View
          style={{
            display: "flex",
            gap: 4,
            flexDirection: "row",
            alignItems: "center",
          }}
        >
          <Pressable style={{}} onPress={() => {}}>
            {content.comments && content.comments.length} Comments
          </Pressable>
          <Dot />
          <Pressable style={{}} onPress={() => {}}>
            {content.repost && content.repost} Reposts
          </Pressable>
        </View>
      </View>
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
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 16,
    justifyContent: "space-between",
    backgroundColor: "white",
    borderBottomColor: "#e0e0e0",
    borderBottomWidth: 1,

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
