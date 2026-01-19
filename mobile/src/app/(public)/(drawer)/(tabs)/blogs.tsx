import { View, Text, FlatList, Image, TouchableOpacity } from 'react-native';
import { blogHooks } from '@/features/blog/blog.hooks';
import { useRouter } from 'expo-router';
import { ROUTER_NAME } from '@/lib/router-name';

export default function BlogListScreen() {
  const router = useRouter();
  const { data: response, isLoading } = blogHooks.useGetBlogs({});
  const blogs = response?.data;

  if (isLoading) {
    return (
      <View className="flex-1 bg-background justify-center items-center">
        <Text className="text-muted-foreground">Loading blogs...</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-background">
      <FlatList
        data={blogs}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 16, gap: 16 }}
        renderItem={({ item }) => (
          <TouchableOpacity 
            className="flex-1 bg-card rounded-xl overflow-hidden border border-border mb-4"
            onPress={() => {
              router.push({
                pathname: ROUTER_NAME.PUBLIC.BLOG_DETAIL,
                params: { id: item.id },
              });
            }}
          >
            <Image 
              source={{ uri: item.image }} 
              className="w-full h-48 bg-muted"
              resizeMode="cover"
            />
            <View className="p-4">
              <Text numberOfLines={2} className="font-bold text-foreground text-lg mb-2">{item.title}</Text>
              <Text numberOfLines={3} className="text-muted-foreground text-sm leading-5">{item.excerpt}</Text>
              <View className="flex-row justify-between items-center mt-4">
                <Text className="text-xs text-primary font-medium">{item.author || 'Unknown'}</Text>
                <Text className="text-xs text-muted-foreground">{new Date(item.date).toLocaleDateString()}</Text>
              </View>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
