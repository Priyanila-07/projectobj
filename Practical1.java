import java.io.*;
import java.util.Scanner;
import java.util.Random;
class Fourth
{ 
public static void main(String[] arg)
{
Scanner sc=new Scanner (System.in);
Random r=new Random();
System.out.print("Enter lower limit:");
int LL=sc.nextInt(); 
System.out.print("Enter upper limit:"); 
int UL=sc.nextInt(); 
int rn=0; 
for(int i=1;i<5;i++)
{
rn=r.nextInt((UL-LL)+1)+11; 
System.out.println("random number genaration:"+rn); 
if(rn<(LL+UL)/3) 
System.out.println("The number is in lower range"); 
else if(rn<2*(LL+UL)/3) 
System.out.println("The number is in middle range"); 
else
System.out.println("The number is in higher range");
}
}
}