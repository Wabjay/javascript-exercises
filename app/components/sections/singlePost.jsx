import { StyleSheet, View } from 'react-native';
import { PostHeader } from '../ui/postHeader.jsx';
import { PostUser } from '../ui/postUser.jsx';
import { Reactions } from '../ui/reactions.jsx';
import { AddReaction } from '../ui/addReaction.jsx';
import { Post } from '../ui/post.jsx';

export function SinglePost({ content, title }) {

  return (
<View style={styles.content}>
  {content.comments && <PostUser content={content} />}
  <View style={{width: '100%'}}>
    <PostHeader content={content} />
    <Post content={content} />
    <Reactions content={content} />
    <AddReaction content={content} />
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
    width: '100%',
  }
});
