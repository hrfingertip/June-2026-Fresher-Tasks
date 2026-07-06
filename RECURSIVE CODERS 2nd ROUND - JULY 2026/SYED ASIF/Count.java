class Count
{
public static void main(String[] args){
int n = 2943;
int count =0;
do{
count++;
n = n/10;
}while(n!=0); 
System.out.println(count);
}
}