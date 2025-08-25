import { StatusBar } from 'expo-status-bar'
import React, { PropsWithChildren } from 'react'
import { View } from 'react-native'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'

interface Iprop extends PropsWithChildren {
  children: React.ReactNode;
}

const MainLayout: React.FC<Iprop> = ({ children }) => {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: "#fcfeffff" }} edges={['top', 'left', 'right',]}>
        <View >
          <StatusBar style="light" />
        </View>
        {children}
      </SafeAreaView>
    </SafeAreaProvider>
  )
}

export default MainLayout