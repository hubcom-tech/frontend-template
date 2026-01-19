import { View, Text, Image, ScrollView, ActivityIndicator } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { blogHooks } from '@/features/blog/blog.hooks';
import { ChevronLeft } from '@/lib/icons';
import { TouchableOpacity } from 'react-native';

export default function BlogDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { data: response, isLoading } = blogHooks.useGetBlog(id);
  const blog = response?.data;

  if (isLoading) {
    return (
      <View className="flex-1 bg-background justify-center items-center">
        <ActivityIndicator size="large" className="text-primary" />
      </View>
    );
  }

  if (!blog) {
    return (
      <View className="flex-1 bg-background justify-center items-center">
        <Text className="text-muted-foreground">Blog post not found</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-background">
       <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        <View className="relative">
          <Image 
            source={{ uri: blog.image }} 
            className="w-full h-64 bg-muted"
            resizeMode="cover"
          />
          <TouchableOpacity 
            onPress={() => router.back()}
             className="absolute top-12 left-4 w-10 h-10 bg-black/30 rounded-full items-center justify-center backdrop-blur-md z-10"
          >
            <ChevronLeft size={24} className="text-white" />
          </TouchableOpacity>
        </View>

        <View className="p-6">
          <Text className="text-sm text-primary font-bold mb-2 uppercase tracking-wider">{new Date(blog.date).toLocaleDateString()}</Text>
          <Text className="text-3xl font-bold text-foreground mb-4 leading-8">{blog.title}</Text>
          
          <View className="flex-row items-center mb-6">
            <View className="w-10 h-10 rounded-full bg-secondary items-center justify-center mr-3">
               <Text className="text-secondary-foreground font-bold text-lg">{blog.author.charAt(0)}</Text>
            </View>
            <View>
               <Text className="text-foreground font-medium">{blog.author}</Text>
               <Text className="text-muted-foreground text-xs">Author</Text>
            </View>
          </View>

          <View className="h-[1px] bg-border mb-6" />

          <Text className="text-foreground text-lg leading-7">
            {blog.content}
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}