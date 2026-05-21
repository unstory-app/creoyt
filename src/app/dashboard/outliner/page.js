"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
import {
  Check,
  Copy,
  Sparkles,
  Save,
  Trash2,
  FileText,
  Loader,
} from "lucide-react";
import { toast } from "sonner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { generateOutline } from "@/app/actions/outliner";

export default function OutlinerPage() {
  const [topic, setTopic] = useState("");
  const [content, setContent] = useState("");
  const [generatedOutline, setGeneratedOutline] = useState([]);
  const [savedOutlines, setSavedOutlines] = useState([]);
  const [isCopied, setIsCopied] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    if (!topic) return;
    setIsGenerating(true);
    try {
      const result = await generateOutline(topic, content);
      setGeneratedOutline(result.sections);
    } catch (error) {
      toast.error("Failed to generate outline");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSave = () => {
    setSavedOutlines([
      ...savedOutlines,
      {
        id: Date.now(),
        topic,
        outline: generatedOutline,
      },
    ]);
    toast.success("Outline saved successfully!");
  };

  const handleDelete = (id) => {
    setSavedOutlines(savedOutlines.filter((outline) => outline.id !== id));
    toast.error("Outline deleted!");
  };

  const copyToClipboard = () => {
    const outlineText = generatedOutline
      .map(
        (section) =>
          `${section.title}\n${section.points
            .map((point) => `  • ${point}`)
            .join("\n")}`
      )
      .join("\n\n");
    navigator.clipboard.writeText(outlineText);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="min-h-screen p-4 md:p-6">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto space-y-6"
      >
        <Tabs defaultValue="generate" className="w-full">
          <TabsList className="bg-background border-b w-full justify-start gap-4 rounded-none p-0">
            <TabsTrigger value="generate" className="data-[state=active]:border-primary border-b-2 border-transparent rounded-none">
              <Sparkles className="w-4 h-4 mr-2" />
              Generate Outline
            </TabsTrigger>
            <TabsTrigger value="saved" className="data-[state=active]:border-primary border-b-2 border-transparent rounded-none">
              <FileText className="w-4 h-4 mr-2" />
              Saved Outlines
            </TabsTrigger>
          </TabsList>

          <TabsContent value="generate">
            <Card className="border">
              <CardHeader>
                <CardTitle className="text-xl font-medium flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-primary" />
                  AI Video Outline Generator
                </CardTitle>
                <CardDescription>
                  Enter your video topic and content to generate a structured outline
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Input
                  placeholder="Enter your video topic..."
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="text-base"
                />
                <Textarea
                  placeholder="Enter additional content or context..."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="min-h-[150px]"
                />
                <Button
                  className="w-full"
                  onClick={handleGenerate}
                  disabled={isGenerating || !topic}
                >
                  {isGenerating ? (
                    <>
                      <Loader className="w-4 h-4 mr-2 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 mr-2" />
                      Generate Outline
                    </>
                  )}
                </Button>

                {generatedOutline.length > 0 && (
                  <Card className="mt-6">
                    <CardHeader className="pb-3">
                      <div className="flex justify-between items-center">
                        <CardTitle className="text-base font-medium">
                          Generated Outline
                        </CardTitle>
                        <div className="flex gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={copyToClipboard}
                          >
                            {isCopied ? (
                              <Check className="w-4 h-4" />
                            ) : (
                              <Copy className="w-4 h-4" />
                            )}
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={handleSave}
                          >
                            <Save className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <ScrollArea className="h-[400px]">
                        {generatedOutline.map((section, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="mb-4"
                          >
                            <h4 className="font-medium mb-2">{section.title}</h4>
                            <ul className="space-y-1 ml-4">
                              {section.points.map((point, idx) => (
                                <li key={idx} className="text-muted-foreground text-sm">
                                  • {point}
                                </li>
                              ))}
                            </ul>
                          </motion.div>
                        ))}
                      </ScrollArea>
                    </CardContent>
                  </Card>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="saved">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl font-medium flex items-center gap-2">
                  <FileText className="w-5 h-5 text-primary" />
                  Saved Outlines
                </CardTitle>
                <CardDescription>
                  Your collection of saved video outlines
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[600px]">
                  <div className="space-y-4">
                    {savedOutlines.map((saved) => (
                      <Card key={saved.id} className="border hover:border-primary/50 transition-colors">
                        <CardHeader className="pb-3">
                          <div className="flex justify-between items-start">
                            <h3 className="font-medium">{saved.topic}</h3>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDelete(saved.id)}
                            >
                              <Trash2 className="w-4 h-4 text-destructive" />
                            </Button>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <div className="text-sm text-muted-foreground space-y-3">
                            {saved.outline.map((section, idx) => (
                              <div key={idx}>
                                <div className="font-medium text-foreground">{section.title}</div>
                                <ul className="mt-1 ml-4 space-y-1">
                                  {section.points.map((point, pidx) => (
                                    <li key={pidx} className="text-sm">• {point}</li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </motion.div>
    </div>
  );
}
