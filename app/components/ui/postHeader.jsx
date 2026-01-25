import { Image, Pressable, StyleSheet, View, Text } from 'react-native';

export function PostHeader({ content, title }) {

  return (
<View style={styles.content}>
      <Image source={content.profileImg} style={styles.image} />
      <View style={{width: '95%', display: 'flex', flexDirection: 'row', alignItems: 'baseline', gap: 12}}>
      <View style={styles.bio}>
        <Text style={{fontSize: 14, fontWeight: '600'}}>{content.name}</Text>
        <Text max style={{color: 'rgba(200, 203, 202, 1)', fontSize: 14}}>{content.role}</Text>
        <Text style={{fontSize: 14}}>{content.time}</Text>
      </View>
      <Pressable style={styles.followButton} onPress={()=>{}}>+ Follow</Pressable>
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
    width: '100%',
    backgroundColor: 'white',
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
    width: 60,
    height: 60,
  },
  followButton: {
    color: '#1DA1F2',
    fontWeight: '700',
    width: 'fit-content',

}
});
