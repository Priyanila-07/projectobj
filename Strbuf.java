import java.io.*;
import java.util.Scanner;
public class Strbuf
{
public static void main(String[] arg)
{
Scanner sc=new Scanner(System.in);
System.out.print("Enter a string:");
String a=sc.nextLine();
StringBuffer sb=new StringBuffer(a);
int length=sb.length();
System.out.println("The string Length of the string:"+length);
StringBuffer rev=new StringBuffer(sb).reverse();
System.out.println("Reversed String:"+rev);
System.out.print("Enter the starting index to delete substring:");
int start=sc.nextInt();
System.out.print("Entert the ending index to delete substring:");
int end=sc.nextInt();
{
if(start>=0 && end<=sb.length() && start<end)
{
sb.delete(start,end);
System.out.println("Entered String  deleted:"+sb);
}
else
{ 
System.out.println("The substring not found...");
}
sc.close();
} 
}
}