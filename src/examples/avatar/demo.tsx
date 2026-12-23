import { Avatar, AvatarFallback } from '@/components/ui/avatar'

export default function AvatarDemo() {
  return (
    <>
      <Avatar>
        <AvatarFallback>AR</AvatarFallback>
      </Avatar>
      <Avatar className="h-8 w-8">
        <AvatarFallback className="text-xs">KS</AvatarFallback>
      </Avatar>
    </>
  )
}
