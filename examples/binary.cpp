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
    vector<int> a{8,3,7,2,6,4,9,1};
    sort(a.begin(), a.end());
    int lo=0, hi=int(a.size())-1;
    int key=9, found=-1;
    while(lo<=hi){
        int m=lo+(hi-lo)/2;
        if(a[m]==key){ found=m; break; }
        if(a[m]<key) lo=m+1;
        else hi=m-1;
    }
    cout << found;
}
