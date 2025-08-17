import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { SEO } from '@/components/SEO';
import { Link } from 'react-router-dom';

const Certificate = () => {
  const [studentName, setStudentName] = useState('');
  const [showCertificate, setShowCertificate] = useState(false);
  const currentDate = new Date().toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  const generateCertificate = () => {
    if (studentName.trim()) {
      setShowCertificate(true);
    }
  };

  const downloadCertificate = () => {
    // In a real app, this would generate a PDF
    const content = `
Certificate of Completion

Introduction to Java Programming

This certifies that

${studentName}

has successfully completed the Introduction to Java Programming course
and demonstrated proficiency in:

• Basic Input/Output Operations
• Conditional Logic and Control Flow  
• Loops and Mathematical Formulas
• Arrays and Data Manipulation
• String Processing and Algorithms
• Object-Oriented Programming Fundamentals

Completed on: ${currentDate}

Java Quest Academy
    `.trim();
    
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Java_Certificate_${studentName.replace(/\s+/g, '_')}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen game-background">
      <SEO title="Certificate – Java Quest" description="Get your Java programming certificate" />
      
      <div className="container mx-auto px-6 py-8">
        <div className="max-w-4xl mx-auto">
          {!showCertificate ? (
            <div className="text-center space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl font-bold text-primary-foreground">🎓 Congratulations!</h1>
                <p className="text-xl text-gray-300">
                  You've completed the Introduction to Java Programming course!
                </p>
                <p className="text-muted-foreground">
                  Enter your name to generate your official certificate of completion.
                </p>
              </div>

              <Card className="game-card max-w-md mx-auto">
                <CardContent className="p-6 space-y-4">
                  <Input
                    placeholder="Enter your full name"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    className="text-center text-lg"
                  />
                  <Button 
                    onClick={generateCertificate}
                    variant="game"
                    className="w-full"
                    disabled={!studentName.trim()}
                  >
                    Generate Certificate
                  </Button>
                </CardContent>
              </Card>
            </div>
          ) : (
            <div className="space-y-8">
              {/* Certificate Display */}
              <Card className="game-card border-2 border-yellow-500/30 shadow-2xl">
                <CardContent className="p-12 text-center space-y-8">
                  <div className="space-y-4">
                    <div className="text-6xl">🏆</div>
                    <h1 className="text-3xl font-bold text-yellow-400">Certificate of Completion</h1>
                    <div className="w-32 h-1 bg-gradient-to-r from-yellow-400 to-yellow-600 mx-auto"></div>
                  </div>

                  <div className="space-y-6">
                    <h2 className="text-2xl font-semibold text-primary-foreground">
                      Introduction to Java Programming
                    </h2>
                    
                    <div className="space-y-4">
                      <p className="text-gray-300">This certifies that</p>
                      <p className="text-4xl font-bold text-yellow-400 font-serif">
                        {studentName}
                      </p>
                      <p className="text-gray-300">
                        has successfully completed the Introduction to Java Programming course<br/>
                        and demonstrated proficiency in fundamental programming concepts
                      </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4 max-w-2xl mx-auto text-sm">
                      <div className="space-y-2">
                        <h3 className="font-semibold text-primary-foreground">Skills Mastered:</h3>
                        <ul className="text-gray-300 space-y-1">
                          <li>• Basic Input/Output Operations</li>
                          <li>• Conditional Logic and Control Flow</li>
                          <li>• Loops and Mathematical Formulas</li>
                        </ul>
                      </div>
                      <div className="space-y-2">
                        <h3 className="font-semibold text-primary-foreground">Advanced Topics:</h3>
                        <ul className="text-gray-300 space-y-1">
                          <li>• Arrays and Data Manipulation</li>
                          <li>• String Processing and Algorithms</li>
                          <li>• Problem-Solving Techniques</li>
                        </ul>
                      </div>
                    </div>

                    <div className="flex justify-between items-center pt-8 border-t border-gray-700">
                      <div className="text-left">
                        <p className="text-sm text-muted-foreground">Completed on:</p>
                        <p className="font-semibold text-primary-foreground">{currentDate}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-yellow-400">Java Quest Academy</p>
                        <p className="text-sm text-muted-foreground">Programming Education</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Actions */}
              <div className="flex gap-4 justify-center">
                <Button onClick={downloadCertificate} variant="game">
                  📥 Download Certificate
                </Button>
                <Button variant="outline" asChild>
                  <Link to="/lessons">Continue Learning</Link>
                </Button>
                <Button variant="outline" onClick={() => setShowCertificate(false)}>
                  Generate New Certificate
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Certificate;