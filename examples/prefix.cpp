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
    vector<int> p{0};
    for(int x:a) p.push_back(p.back()+x);
    int l=2,r=5;
    cout << p[r+1]-p[l];
}
