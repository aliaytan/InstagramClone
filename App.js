import Constants from 'expo-constants';
import React from 'react';
import { Modal, Platform, StyleSheet, Text, View } from 'react-native';

import CardList from './components/CardList';
import Comments from './screens/Comments';
import { fetchImages } from './utils/api';

export default class App extends React.Component {
  state = {
    loading: true,
    error: false,
    items: [],
    showModal: false,
    selectedItemId: null,
    commentsForItem: {},
  };

  async componentDidMount() {
    try {
      const items = await fetchImages();
      this.setState({
        loading: false,
        items,
      });
    } catch (e) {
      this.setState({
        loading: false,
        error: true,
      });
    }
  }

  openCommentScreen = (id) => {
    this.setState({
      showModal: true,
      selectedItemId: id,
    });
  };

  closeCommentScreen = () => {
    this.setState({
      showModal: false,
      selectedItemId: null,
    });
  };

  onSubmitComment = (text) => {
    const { selectedItemId, commentsForItem } = this.state;
    const comments = commentsForItem[selectedItemId] || [];

    const updated = {
      ...commentsForItem,
      [selectedItemId]: [...comments, text],
    };

    this.setState({ commentsForItem: updated });
  };

  render() {
    const { loading, error, items, showModal, selectedItemId, commentsForItem } = this.state;

    if (loading) {
      return (
        <View style={styles.container}>
          <Text>Loading...</Text>
        </View>
      );
    }

    if (error) {
      return (
        <View style={styles.container}>
          <Text>Error...</Text>
        </View>
      );
    }

    return (
      <View style={styles.container}>
        <CardList 
            items={items} 
            commentsForItem={commentsForItem}
            onPressComments={this.openCommentScreen}
        />
        <Modal
            visible={showModal}
            animationType="slide"
            onRequestClose={this.closeCommentScreen}
        >
            <Comments
                style={styles.container}
                comments={commentsForItem[selectedItemId] || []}
                onClose={this.closeCommentScreen}
                onSubmitComment={this.onSubmitComment}
            />
        </Modal>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    marginTop: Platform.OS === 'android' ? Constants.statusBarHeight : 0,
  },
});