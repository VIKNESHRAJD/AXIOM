#include <iostream>
#include <vector>
#include <algorithm>
#include <functional>
#include <numeric>
#include <string>
#include <set>
#include <map>
#include <queue>
#include <stack>
#include <array>
#include <cassert>
#include <utility>
using namespace std;

int main(){
    string s="ABABABC",p="ABABC";
    vector<int> pi(p.size());
    auto step=[&](int j,char c){
        while(j && p[j]!=c) j=pi[j-1];
        return j+int(p[j]==c);
    };
    for(int i=1;i<int(p.size());++i)
        pi[i]=step(pi[i-1],p[i]);
    int j=0,result=-1;
    for(int i=0;i<int(s.size());++i){
        j=step(j,s[i]);
        if(j==int(p.size())){result=i-j+1; break;}
    }
    cout << result;
}
