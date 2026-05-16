import { View, Text } from 'react-native'
import React from 'react'
import { Link } from 'expo-router'

const signIn = () => {
  return (
    <View className="flex-1 items-center justify-center bg-background">
      <Text className="text-2xl font-bold text-primary">Sign In</Text>
      <Link href="/(auth)/sign-in" className="mt-4 text-accent font-bold">Create Account</Link>
    </View>
  )
}

export default signIn