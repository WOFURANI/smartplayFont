import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/Playlistform/button";
import { Input } from "@/components/ui/Playlistform/input";
import { Textarea } from "@/components/ui/Playlistform/textarea";
import { Switch } from "@/components/ui/Playlistform/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/Playlistform/select";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/Playlistform/form";
import { toast } from "sonner";
import { Eye, EyeOff, Server } from "lucide-react";
import { useSessionUser, useToken } from '@/store/authStore'
import { useAuth } from "@/auth";
import { apiCreatePlaylist } from "@/services/PlaylistService";
import Cookies from 'js-cookie';
const formSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100, "Name must be less than 100 characters"),
  description: z.string().trim().min(1, "Description is required").max(500, "Description must be less than 500 characters"),
  username: z.string().trim().min(3, "Username must be at least 3 characters").max(50, "Username must be less than 50 characters"),
  passowrd: z.string().min(6, "Password must be at least 6 characters").max(100, "Password must be less than 100 characters"),
  domainName: z.string().trim().min(1, "Domain name is required").regex(/^[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, "Invalid domain name format"),
  port: z.coerce.number().int().min(1, "Port must be at least 1").max(65535, "Port must be less than 65535"),
  status: z.enum(["active", "inactive", "pending"], { required_error: "Status is required" }),
  userId: z.coerce.number().int().positive("User ID must be a positive number"),
  isPublic: z.boolean().default(false),
  pinCode: z.string().trim().length(4, "PIN code must be exactly 4 digits").regex(/^\d+$/, "PIN code must contain only digits"),
});

export function PlaylistForm() {
  
  const [showPassword, setShowPassword] = useState(false);

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      description: "",
      username: "",
      passowrd: "",
      domainName: "",
      port: 8080,
      status: "active",
      userId: useAuth().user.id ,
      isPublic: false,
      pinCode: "",
    },
  });

  const onSubmit = (data) => {
    console.log("Form submitted:", data);
    apiCreatePlaylist(data, Cookies.get('token'))
    form.reset();
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-6 bg-white rounded-2xl ">
      <div className="form-card rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 rounded-xl bg-bleu-500/10">
            <Server className="h-6 w-6 text-bleu-500" />
          </div>
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-500 to-blue-300 bg-clip-text text-transparent">
              Add Playlist Configuration
            </h1>
            <p className="text-muted-foreground mt-1">Configure your server and playlist settings</p>
          </div>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name</FormLabel>
                    <FormControl>
                      <Input placeholder="My Playlist" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              
            </div>

            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Sample playlist description..." rows={3} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="username"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Username</FormLabel>
                    <FormControl>
                      <Input placeholder="user123" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="passowrd"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Input
                          type={showPassword ? "text" : "password"}
                          placeholder="••••••••"
                          {...field}
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? (
                            <EyeOff className="h-4 w-4 text-muted-foreground" />
                          ) : (
                            <Eye className="h-4 w-4 text-muted-foreground" />
                          )}
                        </Button>
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="domainName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Domain Name</FormLabel>
                    <FormControl>
                      <Input placeholder="example.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="port"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Port</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="8080" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="pinCode"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>PIN Code</FormLabel>
                    <FormControl>
                      <Input placeholder="1234" maxLength={4} {...field} />
                    </FormControl>
                    <FormDescription>4-digit PIN code</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="isPublic"
              render={({ field }) => (
                <FormItem className="flex items-center justify-between rounded-lg border border-border p-4 bg-muted/30">
                  <div className="space-y-0.5">
                    <FormLabel className="text-base">Public Playlist</FormLabel>
                    <FormDescription>Make this playlist visible </FormDescription>
                  </div>
                  <FormControl>
                    <Switch checked={field.value} onCheckedChange={field.onChange} />
                  </FormControl>
                </FormItem>
              )}
            />

            <Button
              type="submit"
              size="lg"
              className="w-full text-white bg-gradient-to-r from-blue-500 to-blue-200 hover:opacity-90 transition-opacity shadow-lg hover:shadow-xl"
            >
              Save Configuration
            </Button>
          </form>
        </Form>
      </div>
    </div>
  );
}
