'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { MessageSquare, Send, Search } from 'lucide-react'
import { messages } from '@/lib/student-data'
import { formatDistanceToNow } from 'date-fns'

export default function InstructorMessagesPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold mb-2">Messages</h1>
        <p className="text-muted-foreground">
          Communicate with your students
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {/* Messages List */}
        <div className="lg:col-span-1 space-y-2">
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search messages..."
              className="pl-9"
            />
          </div>
          <Card>
            <CardContent className="p-0">
              <div className="divide-y">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`p-4 cursor-pointer transition-colors hover:bg-muted/50 ${
                      !message.read ? 'bg-indigo-50 dark:bg-indigo-950/20' : ''
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarFallback>{message.senderAvatar}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <p className="font-semibold text-sm truncate">
                            {message.sender}
                          </p>
                          {!message.read && (
                            <Badge variant="default" className="h-2 w-2 p-0 rounded-full" />
                          )}
                        </div>
                        <p className="text-sm font-medium truncate mb-1">
                          {message.subject}
                        </p>
                        <p className="text-xs text-muted-foreground line-clamp-2">
                          {message.content}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {formatDistanceToNow(new Date(message.timestamp), { addSuffix: true })}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Message View */}
        <div className="lg:col-span-2">
          <Card className="h-full flex flex-col">
            <CardContent className="flex-1 flex flex-col p-0">
              {messages[0] && (
                <>
                  <div className="p-6 border-b">
                    <div className="flex items-start gap-4">
                      <Avatar className="h-12 w-12">
                        <AvatarFallback>{messages[0].senderAvatar}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg mb-1">{messages[0].subject}</h3>
                        <p className="text-sm text-muted-foreground">
                          From: {messages[0].sender} • {formatDistanceToNow(new Date(messages[0].timestamp), { addSuffix: true })}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex-1 p-6 overflow-y-auto">
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">
                      {messages[0].content}
                    </p>
                  </div>
                  <div className="p-6 border-t">
                    <div className="flex gap-2">
                      <Input
                        type="text"
                        placeholder="Type your reply..."
                        className="flex-1"
                      />
                      <Button className="bg-indigo-600 hover:bg-indigo-700">
                        <Send className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </>
              )}
              {!messages[0] && (
                <div className="flex-1 flex items-center justify-center p-12">
                  <div className="text-center">
                    <MessageSquare className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                    <h3 className="text-lg font-semibold mb-2">No message selected</h3>
                    <p className="text-muted-foreground">
                      Select a message from the list to view it
                    </p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
