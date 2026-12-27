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
    vector<int> a{3,7,1,4,9,2,8,5};
    int n=a.size();
    vector<int> tree(2*n);
    copy(a.begin(),a.end(),tree.begin()+n);
    for(int i=n-1;i>0;--i)
        tree[i]=tree[i*2]+tree[i*2+1];
    int sum=0;
    for(int l=n+2,r=n+6;l<r;l/=2,r/=2){
        if(l%2) sum+=tree[l++];
        if(r%2) sum+=tree[--r];
    }
    cout << sum;
}
