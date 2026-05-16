import { View, Text } from 'react-native'
import React from 'react'
import { Link } from 'expo-router'

const signUp = () => {
  return (
    <View className="flex-1 items-center justify-center bg-background">
      <Text className="text-2xl font-bold text-primary">Sign Up</Text>
      <Link href="/(auth)/sign-up" className="mt-4 text-accent font-bold">Already have an account? Sign In</Link>
    </View>
  )
}

export default signUp