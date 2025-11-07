'use client';

import { useState } from 'react';
import { generatePromotion, GeneratePromotionOutput } from '@/ai/flows/generate-promotion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Sparkles, Clipboard, Check } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';

export default function PromotionsPage() {
    const [criteria, setCriteria] = useState('');
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<GeneratePromotionOutput | null>(null);
    const [copied, setCopied] = useState(false);
    const { toast } = useToast();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!criteria) {
            toast({ title: 'Error', description: 'Please provide some criteria for the promotion.', variant: 'destructive' });
            return;
        }
        setLoading(true);
        setResult(null);
        try {
            const promotion = await generatePromotion({ criteria });
            setResult(promotion);
        } catch (error) {
            console.error(error);
            toast({ title: 'AI Error', description: 'Failed to generate promotion. Please try again.', variant: 'destructive' });
        } finally {
            setLoading(false);
        }
    };

    const copyToClipboard = () => {
        if (result?.promotionText) {
            navigator.clipboard.writeText(result.promotionText);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
            toast({ title: 'Copied!', description: 'Promotion text copied to clipboard.' });
        }
    };

    return (
        <div className="grid gap-6 lg:grid-cols-2">
            <Card>
                <form onSubmit={handleSubmit}>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Sparkles className="text-primary" />
                            AI Promotion Generator
                        </CardTitle>
                        <CardDescription>
                            Describe the promotion you want to create. For example: "A 2-for-1 deal on Tacos al Pastor on Tuesdays" or "Discount for slow-moving items like Jarritos".
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Label htmlFor="criteria">Promotion Criteria</Label>
                        <Textarea
                            id="criteria"
                            placeholder="e.g., Happy hour from 4-6 PM on weekdays..."
                            value={criteria}
                            onChange={(e) => setCriteria(e.target.value)}
                            rows={5}
                            disabled={loading}
                        />
                    </CardContent>
                    <CardFooter>
                        <Button type="submit" disabled={loading}>
                            {loading ? 'Generating...' : 'Generate Promotion'}
                        </Button>
                    </CardFooter>
                </form>
            </Card>

            <Card className="flex flex-col">
                <CardHeader>
                    <CardTitle>Generated Promotion</CardTitle>
                    <CardDescription>
                        The AI-generated promotion will appear here. You can copy it and use it in your marketing.
                    </CardDescription>
                </CardHeader>
                <CardContent className="flex-1">
                    {loading && (
                        <div className="space-y-2">
                            <Skeleton className="h-4 w-[80%]" />
                            <Skeleton className="h-4 w-[60%]" />
                            <Skeleton className="h-4 w-[70%]" />
                        </div>
                    )}
                    {result && (
                        <div className="relative rounded-md border bg-muted p-4">
                           <p className="text-sm">{result.promotionText}</p>
                           <Button
                             variant="ghost"
                             size="icon"
                             className="absolute top-2 right-2 h-7 w-7"
                             onClick={copyToClipboard}
                           >
                            {copied ? <Check className="h-4 w-4 text-green-500"/> : <Clipboard className="h-4 w-4"/>}
                           </Button>
                        </div>
                    )}
                    {!loading && !result && <p className="text-sm text-muted-foreground">Waiting for input...</p>}
                </CardContent>
            </Card>
        </div>
    );
}
