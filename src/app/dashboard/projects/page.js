"use client";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";
import { FolderPlus, Grid, Plus, Share2, User, Clock } from "lucide-react";
import Link from "next/link";

export default function ProjectsPage() {
  const projects = {
    all: [
      {
        id: 1,
        name: "Tech Gadget Review Series",
        description: "Weekly reviews of latest tech products",
        status: "Recording",
        lastUpdated: "1 day ago",
        team: ["Alex", "Emma"],
        priority: "High",
      },
      {
        id: 2,
        name: "Coding Tutorial Marathon",
        description: "10-part web development series",
        status: "Editing",
        lastUpdated: "3 days ago",
        team: ["James", "Sofia"],
        priority: "High",
      },
      {
        id: 3,
        name: "Travel Vlog: Europe Tour",
        description: "5-episode travel documentary",
        status: "Planning",
        lastUpdated: "4 days ago",
        team: ["Maria", "Tom"],
        priority: "Medium",
      },
    ],
    my: [
      {
        id: 1,
        name: "Game Development Series",
        description: "Unity tutorial series for beginners",
        status: "Scripting",
        lastUpdated: "12 hours ago",
      },
      {
        id: 2,
        name: "Productivity Apps Review",
        description: "Top 10 apps for content creators",
        status: "Filming",
        lastUpdated: "2 days ago",
      },
    ],
    shared: [
      {
        id: 1,
        name: "Fitness Challenge Videos",
        description: "30-day workout series collab",
        status: "In Review",
        lastUpdated: "1 day ago",
      },
      {
        id: 2,
        name: "Cooking Masterclass",
        description: "International cuisine series",
        status: "Scheduled",
        lastUpdated: "5 days ago",
      },
    ],
  };

  return (
    <div className="min-h-screen p-4 md:p-6">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto space-y-6"
      >
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-medium">Projects</h1>
          <Button size="sm" variant="outline">
            <Plus className="w-4 h-4 mr-2" />
            New Project
          </Button>
        </div>

        <Tabs defaultValue="all" className="space-y-4">
          <TabsList className="bg-background border-b w-full justify-start gap-4 rounded-none p-0">
            <TabsTrigger value="all" className="data-[state=active]:border-primary border-b-2 border-transparent rounded-none">
              <Grid className="w-4 h-4 mr-2" />
              All Projects
            </TabsTrigger>
            <TabsTrigger value="my" className="data-[state=active]:border-primary border-b-2 border-transparent rounded-none">
              <User className="w-4 h-4 mr-2" />
              My Projects
            </TabsTrigger>
            <TabsTrigger value="shared" className="data-[state=active]:border-primary border-b-2 border-transparent rounded-none">
              <Share2 className="w-4 h-4 mr-2" />
              Shared
            </TabsTrigger>
          </TabsList>

          {Object.entries(projects).map(([key, projectList]) => (
            <TabsContent key={key} value={key}>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <Card className="border border-dashed hover:border-primary/50 transition-colors">
                  <CardContent className="flex flex-col items-center justify-center h-[180px] cursor-pointer">
                    <FolderPlus className="w-6 h-6 mb-2 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">Create New Project</p>
                  </CardContent>
                </Card>

                {projectList.map((project) => (
                  <Card key={project.id} className="hover:border-primary/50 transition-colors">
                    <CardHeader className="space-y-1">
                      <Link href={`/dashboard/projects/${project.id}`}>
                        <CardTitle className="text-base font-medium hover:text-primary transition-colors">
                          {project.name}
                        </CardTitle>
                        <CardDescription className="text-sm">
                          {project.description}
                        </CardDescription>
                      </Link>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-col gap-3">
                        <div className="flex items-center gap-2">
                          <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary">
                            {project.status}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <Clock className="w-3 h-3" />
                          <span>Updated {project.lastUpdated}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </motion.div>
    </div>
  );
}
