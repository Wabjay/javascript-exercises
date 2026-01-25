import { Image, Pressable, StyleSheet, View, Text } from 'react-native';

export function PostUser({ content, title }) {

  return (
    
<View style={styles.content}>
      <Image source={content.comments[content.comments.length - 1]?.userImg} style={styles.image} />
      <View style={{width: '90%', display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', gap: 12}}>
        <Text style={{fontSize: 14, fontWeight: '600'}}>{content.comments[content.comments.length - 1]?.user}</Text>
      <View style={{display: 'flex', gap: 4, flexDirection: 'row', alignItems: 'center'}}>
      <Pressable style={{}} onPress={()=>{}}>...</Pressable>
      <Pressable style={{}} onPress={()=>{}}>x</Pressable>
      </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  heading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  content: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    gap: 12,
    marginBottom: 8,
    backgroundColor: 'white',
    width: '100%',
  },
  bio: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    width: '65%',
    fontSize: 18,
  },
  image: {
    borderRadius: '100%',
    width: 32,
    height: 32,
  }
});
